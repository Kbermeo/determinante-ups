function generateMatrix() {
  const size = parseInt(document.getElementById("size").value);
  const matrixDiv = document.getElementById("matrix");
  matrixDiv.innerHTML = "";
  matrixDiv.style.gridTemplateColumns = `repeat(${size}, auto)`;

  for (let i = 0; i < size * size; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.value = "0";
    input.id = `cell-${i}`;
    matrixDiv.appendChild(input);
  }
}

function getMatrixValues(size) {
  const matrix = [];
  for (let i = 0; i < size; i++) {
    const row = [];
    for (let j = 0; j < size; j++) {
      const value = parseFloat(document.getElementById(`cell-${i * size + j}`).value) || 0;
      row.push(value);
    }
    matrix.push(row);
  }
  return matrix;
}

function determinant(matrix) {
  const size = matrix.length;

  if (size === 2) {
    return matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0];
  }

  if (size === 3) {
    return (
      matrix[0][0]*matrix[1][1]*matrix[2][2] +
      matrix[0][1]*matrix[1][2]*matrix[2][0] +
      matrix[0][2]*matrix[1][0]*matrix[2][1] -
      matrix[0][2]*matrix[1][1]*matrix[2][0] -
      matrix[0][0]*matrix[1][2]*matrix[2][1] -
      matrix[0][1]*matrix[1][0]*matrix[2][2]
    );
  }

  return 0;
}

function calculateDet() {
  const size = parseInt(document.getElementById("size").value);
  const matrix = getMatrixValues(size);
  const det = determinant(matrix);
  document.getElementById("result").innerText = `Determinante: ${det}`;
}

// Carga inicial
generateMatrix();
