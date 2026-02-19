
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v8 = a5 ?? a5;
FuzzerInjectionPoint(3);
    const v9 = a6 ?? a6;
FuzzerInjectionPoint(4);
    const v10 = a7 ?? v8;
FuzzerInjectionPoint(5);
    const v11 = a6 ?? f4;
FuzzerInjectionPoint(6);
    a6 ?? v11;
FuzzerInjectionPoint(7);
    const v13 = ~3916;
FuzzerInjectionPoint(8);
    v13 | v13;
FuzzerInjectionPoint(9);
    v11 != 10;
FuzzerInjectionPoint(10);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(11);
        return { ...v10 };
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f17.b = f17;
FuzzerInjectionPoint(14);
    const v22 = Uint8ClampedArray.bind;
FuzzerInjectionPoint(15);
    try { v22(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v24 = Uint16Array.length;
FuzzerInjectionPoint(17);
    v24 + v24;
FuzzerInjectionPoint(18);
    function f26(a27) {
FuzzerInjectionPoint(19);
        return Uint8ClampedArray;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    Uint16Array.toString = f26;
FuzzerInjectionPoint(22);
    const v28 = a7 ?? a7;
FuzzerInjectionPoint(23);
    v28 ?? v28;
FuzzerInjectionPoint(24);
    v9 ?? v28;
FuzzerInjectionPoint(25);
    class C32 {

        static [512] = 16;

    }
FuzzerInjectionPoint(28);
    const v33 = {};
FuzzerInjectionPoint(29);
    return f26;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v35 = f4(Uint8ClampedArray, f4(), f4);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(33);
f4(512, v35, Uint16Array);