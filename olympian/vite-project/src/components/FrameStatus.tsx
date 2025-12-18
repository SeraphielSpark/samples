function FrameStatus() {
  let list = ["USA", "FRANCE", "GERMANY", "TOKYO", "CANADA"];
  //list = [];

  return (
    <>
      {list.length === 0 && <p>No Country Available</p>}
      <div>
        {list.map((item, index) => (
          <p
            key={item}
            onClick={() => {
              alert(item + " " + index);
            }}
          >
            {item}
          </p>
        ))}
      </div>
    </>
  );
}

export default FrameStatus;
