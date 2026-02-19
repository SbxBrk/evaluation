
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = /fw/mudgi;
FuzzerInjectionPoint(2);
const v4 = /a*b|c/vs;
FuzzerInjectionPoint(3);
try { v4.constructor(7827, 257); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = v4.constructor;
FuzzerInjectionPoint(5);
v6.$2 = v6;
FuzzerInjectionPoint(6);
let v7;
FuzzerInjectionPoint(7);
try { v7 = new v6(v4, -22035); } catch (e) {}
FuzzerInjectionPoint(8);
v7 ?? v7;
FuzzerInjectionPoint(9);
/7(x)(x)(x)\2FN[\ca]?/mvsi;
FuzzerInjectionPoint(10);
let v11 = -13;
FuzzerInjectionPoint(11);
let v12 = 13;
FuzzerInjectionPoint(12);
-v12;
FuzzerInjectionPoint(13);
v12--;
FuzzerInjectionPoint(14);
v12 % v12;
FuzzerInjectionPoint(15);
const v17 = [0.6237383012941176,0.791343579867044,NaN,-1.0,-4.0,NaN];
FuzzerInjectionPoint(16);
[-299882.27807769435,0.29747818039009943,0.2400263760760003,-1.0,-942.4448673302983,0.5021165094642429,-1000000000000.0];
FuzzerInjectionPoint(17);
WeakRef = [2.7663489459380436e+306,-458418.1225577404,75.6277772351591,1.0,0.34223288269488883,-1000000000.0];
FuzzerInjectionPoint(18);
const v22 = 957373664n ^ 957373664n;
FuzzerInjectionPoint(19);
function f23(a24) {
FuzzerInjectionPoint(20);
    function f25() {
FuzzerInjectionPoint(21);
        const v26 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(22);
        try { v26.keys(); } catch (e) {}
FuzzerInjectionPoint(23);
        const v29 = v26.fill(v26)[4];
FuzzerInjectionPoint(24);
        try { v29.copyWithin(v7, v17); } catch (e) {}
FuzzerInjectionPoint(25);
        const v31 = v26.pop();
FuzzerInjectionPoint(26);
        try { v31.keys(); } catch (e) {}
FuzzerInjectionPoint(27);
        v31[5];
FuzzerInjectionPoint(28);
        const v34 = v31[1];
FuzzerInjectionPoint(29);
        v34[5] = v34;
FuzzerInjectionPoint(30);
        const v35 = v34[1];
FuzzerInjectionPoint(31);
        try { v35.push(v11); } catch (e) {}
FuzzerInjectionPoint(32);
        for (let v37 = 0; v37 < 5; v37++) {
FuzzerInjectionPoint(33);
            v37 !== v37;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        return f25;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    const v39 = f25();
FuzzerInjectionPoint(38);
    try { v39.propertyIsEnumerable(v22); } catch (e) {}
FuzzerInjectionPoint(39);
    let v41;
FuzzerInjectionPoint(40);
    try { v41 = v39(); } catch (e) {}
FuzzerInjectionPoint(41);
    const v42 = v41.arguments;
FuzzerInjectionPoint(42);
    v42 ?? v42;
FuzzerInjectionPoint(43);
    const v44 = f25();
FuzzerInjectionPoint(44);
    try { new v44(); } catch (e) {}
FuzzerInjectionPoint(45);
    return f23;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v46 = f23(f23);
FuzzerInjectionPoint(48);
try { v46.call(v46); } catch (e) {}
FuzzerInjectionPoint(49);
try { v46.bind(v3); } catch (e) {}
FuzzerInjectionPoint(50);
f23();
FuzzerInjectionPoint(51);
v11 = v17.length;
FuzzerInjectionPoint(52);
%OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(53);
const v51 = f23();
FuzzerInjectionPoint(54);
v51.d = v51;
FuzzerInjectionPoint(55);