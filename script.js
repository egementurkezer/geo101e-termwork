function changeMode() {
  var type = document.getElementById("calcType").value;
  if (type == "1") {
    document.getElementById("mode1").style.display = "block";
    document.getElementById("mode2").style.display = "none";
  } else {
    document.getElementById("mode1").style.display = "none";
    document.getElementById("mode2").style.display = "block";
  }
  document.getElementById("fundOut").style.display = "none";
}

function calculateFundamental() {
  var type = document.getElementById("calcType").value;
  var unit = document.getElementById("angleUnit").value;
  var out = document.getElementById("fundOut");

  if (type == "1") {
    var xa = parseFloat(document.getElementById("xa1").value);
    var ya = parseFloat(document.getElementById("ya1").value);
    var s = parseFloat(document.getElementById("sab").value);
    var t = parseFloat(document.getElementById("tab").value);

    if (isNaN(xa) || isNaN(ya) || isNaN(s) || isNaN(t)) {
      out.innerHTML = "Please enter valid numbers.";
      out.style.display = "block";
      return;
    }

    var rad;
    if (unit == "grad") {
      rad = t * Math.PI / 200;
    } else {
      rad = t * Math.PI / 180;
    }

    var xb = xa + s * Math.cos(rad);
    var yb = ya + s * Math.sin(rad);

    out.innerHTML = "<b>XB =</b> " + xb.toFixed(4) + " m<br><b>YB =</b> " + yb.toFixed(4) + " m";
    out.style.display = "block";
  } else {
    var xa = parseFloat(document.getElementById("xa2").value);
    var ya = parseFloat(document.getElementById("ya2").value);
    var xb = parseFloat(document.getElementById("xb2").value);
    var yb = parseFloat(document.getElementById("yb2").value);

    if (isNaN(xa) || isNaN(ya) || isNaN(xb) || isNaN(yb)) {
      out.innerHTML = "Please enter valid numbers.";
      out.style.display = "block";
      return;
    }

    var dx = xb - xa;
    var dy = yb - ya;
    var s = Math.sqrt(dx * dx + dy * dy);
    var rad = Math.atan2(dy, dx);
    if (rad < 0) {
      rad = rad + 2 * Math.PI;
    }

    var t;
    var label;
    if (unit == "grad") {
      t = rad * 200 / Math.PI;
      label = "gon";
    } else {
      t = rad * 180 / Math.PI;
      label = "°";
    }

    out.innerHTML = "<b>SAB =</b> " + s.toFixed(4) + " m<br><b>tAB =</b> " + t.toFixed(4) + " " + label;
    out.style.display = "block";
  }
}

function transformCoordinates() {
  var lx1 = parseFloat(document.getElementById("lx1").value);
  var ly1 = parseFloat(document.getElementById("ly1").value);
  var gx1 = parseFloat(document.getElementById("gx1").value);
  var gy1 = parseFloat(document.getElementById("gy1").value);

  var lx2 = parseFloat(document.getElementById("lx2").value);
  var ly2 = parseFloat(document.getElementById("ly2").value);
  var gx2 = parseFloat(document.getElementById("gx2").value);
  var gy2 = parseFloat(document.getElementById("gy2").value);

  var lxp = parseFloat(document.getElementById("lxp").value);
  var lyp = parseFloat(document.getElementById("lyp").value);

  var out = document.getElementById("coordOut");

  if (isNaN(lx1) || isNaN(ly1) || isNaN(gx1) || isNaN(gy1) ||
      isNaN(lx2) || isNaN(ly2) || isNaN(gx2) || isNaN(gy2) ||
      isNaN(lxp) || isNaN(lyp)) {
    out.innerHTML = "Please enter valid numbers for all coordinates.";
    out.style.display = "block";
    return;
  }

  var dx = lx2 - lx1;
  var dy = ly2 - ly1;
  var dX = gx2 - gx1;
  var dY = gy2 - gy1;

  var denom = dx * dx + dy * dy;
  if (denom == 0) {
    out.innerHTML = "Common Point 1 and Point 2 cannot be the same.";
    out.style.display = "block";
    return;
  }

  var a = (dX * dx + dY * dy) / denom;
  var b = (dY * dx - dX * dy) / denom;
  var x0 = gx1 - (a * lx1 - b * ly1);
  var y0 = gy1 - (b * lx1 + a * ly1);

  var gxp = a * lxp - b * lyp + x0;
  var gyp = b * lxp + a * lyp + y0;

  out.innerHTML = "<b>New Point Coordinates:</b><br>" +
    "<b>X =</b> " + gxp.toFixed(4) + " m<br>" +
    "<b>Y =</b> " + gyp.toFixed(4) + " m<br>" +
    "<small>a = " + a.toFixed(5) + ", b = " + b.toFixed(5) + ", X0 = " + x0.toFixed(3) + ", Y0 = " + y0.toFixed(3) + "</small>";
  out.style.display = "block";
}

function calculateAngles() {
  var ids = ["a1", "a2", "a3", "a4"];
  var tbody = document.getElementById("angleBody");
  tbody.innerHTML = "";

  for (var i = 0; i < 4; i++) {
    var deg = parseFloat(document.getElementById(ids[i]).value);
    if (isNaN(deg)) {
      alert("Please enter all 4 angles.");
      return;
    }

    var rad1 = deg * Math.PI / 180;
    var sin1 = Math.sin(rad1).toFixed(5);
    var cos1 = Math.cos(rad1).toFixed(5);
    var tan1 = Math.abs(Math.cos(rad1)) < 0.0000001 ? "Undefined" : Math.tan(rad1).toFixed(5);

    var grad = deg * 10 / 9;
    var rad2 = grad * Math.PI / 200;
    var sin2 = Math.sin(rad2).toFixed(5);
    var cos2 = Math.cos(rad2).toFixed(5);
    var tan2 = Math.abs(Math.cos(rad2)) < 0.0000001 ? "Undefined" : Math.tan(rad2).toFixed(5);

    tbody.innerHTML += "<tr>" +
      "<td>Angle " + (i + 1) + "</td>" +
      "<td>" + deg.toFixed(2) + "</td>" +
      "<td>" + sin1 + "</td>" +
      "<td>" + cos1 + "</td>" +
      "<td>" + tan1 + "</td>" +
      "<td>" + grad.toFixed(4) + "</td>" +
      "<td>" + sin2 + "</td>" +
      "<td>" + cos2 + "</td>" +
      "<td>" + tan2 + "</td>" +
      "</tr>";
  }

  document.getElementById("angleTable").style.display = "table";
}

function makeMatrices() {
  var rA = parseInt(document.getElementById("rowsA").value);
  var cA = parseInt(document.getElementById("colsA").value);
  var cB = parseInt(document.getElementById("colsB").value);

  var textA = "";
  for (var i = 0; i < rA; i++) {
    for (var j = 0; j < cA; j++) {
      textA += '<input type="number" step="any" class="w3-border m-cell" id="A_' + i + '_' + j + '" value="1">';
    }
    textA += "<br>";
  }
  document.getElementById("matA").innerHTML = textA;

  var textB = "";
  for (var i = 0; i < cA; i++) {
    for (var j = 0; j < cB; j++) {
      textB += '<input type="number" step="any" class="w3-border m-cell" id="B_' + i + '_' + j + '" value="2">';
    }
    textB += "<br>";
  }
  document.getElementById("matB").innerHTML = textB;
  document.getElementById("matOut").innerHTML = "";
}

function multiply() {
  var rA = parseInt(document.getElementById("rowsA").value);
  var cA = parseInt(document.getElementById("colsA").value);
  var cB = parseInt(document.getElementById("colsB").value);

  var A = [];
  for (var i = 0; i < rA; i++) {
    A[i] = [];
    for (var j = 0; j < cA; j++) {
      var val = parseFloat(document.getElementById("A_" + i + "_" + j).value);
      if (isNaN(val)) {
        alert("Fill all values in Matrix A.");
        return;
      }
      A[i][j] = val;
    }
  }

  var B = [];
  for (var i = 0; i < cA; i++) {
    B[i] = [];
    for (var j = 0; j < cB; j++) {
      var val = parseFloat(document.getElementById("B_" + i + "_" + j).value);
      if (isNaN(val)) {
        alert("Fill all values in Matrix B.");
        return;
      }
      B[i][j] = val;
    }
  }

  var result = "<h5><b>Result (A x B)</b></h5>";
  result += '<table class="w3-table w3-bordered w3-centered" style="width:auto;">';
  for (var i = 0; i < rA; i++) {
    result += "<tr>";
    for (var j = 0; j < cB; j++) {
      var sum = 0;
      for (var k = 0; k < cA; k++) {
        sum += A[i][k] * B[k][j];
      }
      result += '<td class="w3-border w3-pale-green">' + parseFloat(sum.toFixed(4)) + '</td>';
    }
    result += "</tr>";
  }
  result += "</table>";
  document.getElementById("matOut").innerHTML = result;
}

window.onload = function() {
  makeMatrices();
};