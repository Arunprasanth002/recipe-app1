import './summa.scss';

const Summa = ({ recipes }) => {
  return (
    <div className="card-container">
      {recipes?.map((datu, index) => (
        <div className="maincard" key={index}>
          <h3>{datu.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default Summa;