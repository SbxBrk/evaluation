
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    undefined > undefined;
FuzzerInjectionPoint(3);
    const v9 = {

        p(a7, a8) {
FuzzerInjectionPoint(5);
            return a7;
FuzzerInjectionPoint(6);
        },

        h: "FK",

        15: 4.207808696926721e+307,

    };
FuzzerInjectionPoint(10);
    v9.c = v9;
FuzzerInjectionPoint(11);
    v9.f = v9;
FuzzerInjectionPoint(12);
    function f11() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f12(a13) {
FuzzerInjectionPoint(15);
        return f2;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Object.defineProperty(this, 10, { configurable: true, enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(18);
    return f11;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2("FK");
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(23);
f2();