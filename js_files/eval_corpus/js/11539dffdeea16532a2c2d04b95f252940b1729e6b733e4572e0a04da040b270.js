
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        toString(a4, a5) {
FuzzerInjectionPoint(4);
            for (const v6 in a4) {
FuzzerInjectionPoint(5);
                this << (this | 1.1766686630465608e+308);
FuzzerInjectionPoint(6);
                super.indexOf();
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        },

        ..."d",

    };
FuzzerInjectionPoint(11);
    return v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f0();
FuzzerInjectionPoint(14);
const v12 = f0();
FuzzerInjectionPoint(15);
const v13 = f0();
FuzzerInjectionPoint(16);
try {
FuzzerInjectionPoint(17);
    v11.toString(v12);
FuzzerInjectionPoint(18);
} catch(e16) {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v19 = new Float32Array(8);
FuzzerInjectionPoint(21);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(22);
    const v24 = a22 ?? a22;
FuzzerInjectionPoint(23);
    for (const v25 of v19) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    try {
FuzzerInjectionPoint(26);
        v13.toString(a22);
FuzzerInjectionPoint(27);
    } catch(e27) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v28 = a21 ?? a21;
FuzzerInjectionPoint(30);
    257 ** v24;
FuzzerInjectionPoint(31);
    -v28;
FuzzerInjectionPoint(32);
    a21 >>> a21;
FuzzerInjectionPoint(33);
    const v33 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(34);
    try { v33.every(v28); } catch (e) {}
FuzzerInjectionPoint(35);
    for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f20();
FuzzerInjectionPoint(39);
f20();
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(41);
f20();