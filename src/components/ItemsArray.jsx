import DisplayItem from "./DisplayItem";

const ItemsArray = ({ foodItems }) => {
  return (
    <>
      {foodItems.map((items, index) => (
        <DisplayItem
          key={index}
          todoItem={items.item}
          todoDate={items.dueDate}
        />
      ))}
    </>
  );
};
export default ItemsArray;
