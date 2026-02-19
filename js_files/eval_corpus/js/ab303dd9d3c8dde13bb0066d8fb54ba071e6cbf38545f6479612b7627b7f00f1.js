
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v7 = {

        ["4"](a6) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    v7.f = v7;
FuzzerInjectionPoint(7);
    const v8 = [1000.0,-1000.0];
FuzzerInjectionPoint(8);
    Object.defineProperty(v8, "g", { writable: true, configurable: true, enumerable: true, value: v8 });
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
    class C9 {

        #n(a11, a12) {
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    const t13 = -4294967295;
FuzzerInjectionPoint(15);
    t13[65536] = BigUint64Array;
FuzzerInjectionPoint(16);
    return "4";
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3(f3);
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();