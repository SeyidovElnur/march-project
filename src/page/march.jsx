








// import React from 'react';
// import "./march.css";
// // Импортируем именно так, как файл называется в папке слева
// import MarchGirl from '../img/MarchGirl.png'; 
// import { useState } from 'react';

// function March() {
//   console.log("Путь к картинке:", MarchGirl); // Проверь в консоли, что выводит это сообщение
//   const [val, setVal] = useState(0); // Начальное значение — 0

//   return (
//     <div className="center">
//       <div className="container-row">
//         <div className="slider-wrapper">
//           <div className="visible-track"></div>
//           <input 
//   type="range" 
//   min="0" 
//   max="100" 
//   value={val} 
//   onChange={(e) => setVal(e.target.value)} 
//   className="real-input" 
// />
//         </div>

//         <div className="girl-image-container">
//           {/* Используем переменную из импорта */}
//           <img src={MarchGirl} alt="Girl" className="girl-img" />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default March;





import React, { useState } from 'react';
import "./march.css";
import MarchGirl from '../img/MarchGirl.png'; 

function March() {
  const [val, setVal] = useState(0);

  return (
    <div className="center">
      {/* Контейнер-фиксатор */}
      <div className="relative-container">
        
        {/* Твой основной ряд (ползунок + девушка) */}
        <div className="container-row">
          <div className="slider-wrapper">
            <div className="visible-track"></div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={val} 
              onChange={(e) => setVal(e.target.value)} 
              className="real-input" 
            />
          </div>

          <div className="girl-image-container">
            <img src={MarchGirl} alt="Girl" className="girl-img" />
          </div>
        </div>

        {/* Надписи, которые НЕ двигают контент выше */}
        <div className="absolute-message-box">
          {Number(val) === 0 && (
            <p className="hint-text">Move the slider to the right →</p>
          )}
          
          {Number(val) === 100 && (
            <div className="final-text">
              <p>You are very dear to me, thank you for being there.💚</p>
              <p>The world is brighter with you.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default March;



