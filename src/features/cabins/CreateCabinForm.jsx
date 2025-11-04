import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import FormRow from "../../ui/FormRow";
import { useCreateCabin } from "./useCreateCabin";
import { useEDitCabin } from "./useEditCabin";

function CreateCabinForm({ cabinToEdit = {} }) {
  const { id: editId, ...editValues } = cabinToEdit;
  const isEditSession = Boolean(editId);
  const { handleSubmit, register, reset, getValues, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;
  const { isCreating, createCabin } = useCreateCabin();
  const { isEditing, editCabin } = useEDitCabin();
  const isWorking = isEditing || isCreating;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];
    if (isEditSession)
      editCabin(
        { newCabinData: { ...data, image }, id: editId },
        { onSuccess: () => reset() }
      );
    else
      createCabin(
        { ...data, image: data.image[0] },
        {
          onSuccess: () => reset(),
        }
      );
  }
  function onError(errors) {
    console.log(errors);
  }
  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow label="شماره سوییت" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isWorking}
          {...register("name", {
            required: "پر کردن این فیلد الزامی است",
          })}
        />
      </FormRow>

      <FormRow label="حداکثر ظرفیت" error={errors?.maxCapacity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          disabled={isWorking}
          {...register("maxCapacity", {
            required: "پر کردن این فیلد الزامی است",
            min: {
              value: 1,
              message: "ظرفیت باید حداقل یک باشد",
            },
          })}
        />
      </FormRow>

      <FormRow label="قیمت" error={errors?.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          disabled={isWorking}
          {...register("regularPrice", {
            required: "پر کردن این فیلد الزامی است",
          })}
        />
      </FormRow>
      <FormRow label="تخفیف" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          defaultValue={Number(0)}
          disabled={isWorking}
          {...register("discount", {
            required: "پر کردن این فیلد الزامی است",
            validate: (value) =>
              Number(value) <= Number(getValues().regularPrice) ||
              "تخفیف نمی تواند از قیمت بیشتر باشد",
          })}
        />
      </FormRow>
      <FormRow label="توضیحات" error={errors?.description?.message}>
        <Textarea
          type="number"
          id="description"
          disabled={isWorking}
          defaultValue=""
          {...register("description", {
            required: "پر کردن این فیلد الزامی است",
          })}
        />
      </FormRow>
      <FormRow label="عکس" error={errors?.image?.message}>
        <FileInput
          id="image"
          accept="image/*"
          disabled={isWorking}
          {...register("image", {
            required: isEditSession
              ? false
              : "سوییت جدید نمی تواند بدون عکس باشد",
          })}
        />
      </FormRow>

      <FormRow>
        <Button variation="secondary" type="reset">
          لغو کردن
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "ویرایش سوییت" : "افزودن سوییت"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
