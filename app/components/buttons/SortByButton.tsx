import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export default function SortByButton() {
  return (
    <NativeSelect className="border-none shadow-none">
      <NativeSelectOption value="">Sort By</NativeSelectOption>
      <NativeSelectOption value="price-high-to-low">
        Price high to low
      </NativeSelectOption>
      <NativeSelectOption value="price-low-to-high">
        Price low to high
      </NativeSelectOption>
    </NativeSelect>
  );
}
