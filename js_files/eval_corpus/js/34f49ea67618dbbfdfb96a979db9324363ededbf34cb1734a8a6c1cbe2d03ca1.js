
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f7(a8, a9) {
FuzzerInjectionPoint(3);
        const v10 = ("undefined").constructor;
FuzzerInjectionPoint(4);
        function f11() {
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f12(a13) {
FuzzerInjectionPoint(8);
            return v10;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Object.defineProperty(v10, "numeric", { configurable: true, get: f11, set: f12 });
FuzzerInjectionPoint(11);
        v10.fromCharCode(a8).localeCompare(f7, v10, v10);
FuzzerInjectionPoint(12);
        return f2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f16() {
FuzzerInjectionPoint(15);
        return 3;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f7[Symbol.toPrimitive] = f16;
FuzzerInjectionPoint(18);
    f7();
FuzzerInjectionPoint(19);
    return f7;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const t20 = f2(f2, 1000000000.0);
FuzzerInjectionPoint(22);
t20(1000000000.0);
FuzzerInjectionPoint(23);