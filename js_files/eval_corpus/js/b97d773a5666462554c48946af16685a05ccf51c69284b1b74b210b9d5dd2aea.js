
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(8);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = Math.acosh();
FuzzerInjectionPoint(4);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(6);
            const v14 = v2[v13];
FuzzerInjectionPoint(7);
            v14[Symbol] = v14;
FuzzerInjectionPoint(8);
            let v16;
FuzzerInjectionPoint(9);
            try { v16 = ("55855").repeat(v7); } catch (e) {}
FuzzerInjectionPoint(10);
            v16.slice(v16);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f9();
FuzzerInjectionPoint(15);
    f9(a4, a4, f3);
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
    f9();
FuzzerInjectionPoint(18);
    return v2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v21 = f3.prototype;
FuzzerInjectionPoint(21);
v21.constructor(v21, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(22);