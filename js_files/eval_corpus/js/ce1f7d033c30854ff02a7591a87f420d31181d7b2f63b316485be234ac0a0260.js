
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const v7 = [6,4294967297];
FuzzerInjectionPoint(3);
const v8 = [22730,-15210,-4294967296,-61524,0,10,13];
FuzzerInjectionPoint(4);
const v9 = [7,3,16,9007199254740991];
FuzzerInjectionPoint(5);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(6);
    const v16 = { [Infinity]: a14, g: a15, [-30269n]: Infinity };
FuzzerInjectionPoint(7);
    let v17 = 0;
FuzzerInjectionPoint(8);
    while (v17 < 3) {
FuzzerInjectionPoint(9);
        v7.__proto__;
FuzzerInjectionPoint(10);
        v17++;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v16;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f11(v9, v8, 0.29500440946056994, 2n);
FuzzerInjectionPoint(15);
f11(v7, -2.2250738585072014e-308, -2.2250738585072014e-308, 4294967296n);
FuzzerInjectionPoint(16);
f11(v9, v7, Infinity, 4294967296n);
FuzzerInjectionPoint(17);
let v25 = 406179702;
FuzzerInjectionPoint(18);
new Map();
FuzzerInjectionPoint(19);
function f31() {
FuzzerInjectionPoint(20);
    const v32 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
    for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(22);
        v25++;
FuzzerInjectionPoint(23);
        v33 & v33;
FuzzerInjectionPoint(24);
        const v36 = v32[v25];
FuzzerInjectionPoint(25);
        Infinity * v36;
FuzzerInjectionPoint(26);
        const v38 = v36 != v36;
FuzzerInjectionPoint(27);
        v38 || v38;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v42 = {

        set b(a41) {
FuzzerInjectionPoint(31);
            super[0.29500440946056994] = this;
FuzzerInjectionPoint(32);
        },

    };
FuzzerInjectionPoint(34);
    return BigUint64Array;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f31(v8, f11);
FuzzerInjectionPoint(37);
f31();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(39);
f31();