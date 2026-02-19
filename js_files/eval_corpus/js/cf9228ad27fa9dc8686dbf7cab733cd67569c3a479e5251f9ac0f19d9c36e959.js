
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    function f9() {
FuzzerInjectionPoint(3);
        function f11(a12) {
FuzzerInjectionPoint(4);
            let v14 = -1;
FuzzerInjectionPoint(5);
            const v16 = --v14;
FuzzerInjectionPoint(6);
            v14 * 268435439;
FuzzerInjectionPoint(7);
            return v16;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        this.onmessage = f11;
FuzzerInjectionPoint(10);
        return Uint32Array;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v20 = {};
FuzzerInjectionPoint(13);
    let v23 = -1580461605;
FuzzerInjectionPoint(14);
    -5.0 | v23;
FuzzerInjectionPoint(15);
    v23--;
FuzzerInjectionPoint(16);
    Object.defineProperty(v20, 5, { writable: true, enumerable: true, get: f6, set: f9 });
FuzzerInjectionPoint(17);
    return 46;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);