/**
 * backendData.js
 *
 * Static data for the Backend screen.
 * Separating data from UI means the screen component stays
 * focused on rendering logic, and new PDFs can be added
 * by editing only this file.
 */

const backendData = {
  Python: require('../../assets/pdf/Backend/python.pdf'),
  Java: require('../../assets/pdf/Backend/java.pdf'),
  PHP: require('../../assets/pdf/Backend/PHP.pdf'),
  'C#': require('../../assets/pdf/Backend/Csharp.pdf'),
  ExpressJS: require('../../assets/pdf/Backend/ExpressJs.pdf'),
  MongoDB: require('../../assets/pdf/Backend/MongoDB.pdf'),
  NodeJS: require('../../assets/pdf/Backend/NodeJs.pdf'),
};

export default backendData;
