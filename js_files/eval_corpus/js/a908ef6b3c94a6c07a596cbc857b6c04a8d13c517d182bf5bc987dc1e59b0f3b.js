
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
    const v8 = v7.__lookupSetter__;
FuzzerInjectionPoint(7);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(8);
    v7.f = v7;
FuzzerInjectionPoint(9);
    const v10 = [1000.0,-1000.0];
FuzzerInjectionPoint(10);
    v10[1] = v10;
FuzzerInjectionPoint(11);
    Object.defineProperty(v10, "g", { writable: true, configurable: true, enumerable: true, value: v10 });
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
    class C11 {

        #n(a13, a14) {
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    try { new C11(); } catch (e) {}
FuzzerInjectionPoint(18);
    const t17 = -4294967295;
FuzzerInjectionPoint(19);
    t17[65536] = BigUint64Array;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f3(BigUint64Array);
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);
f3("4");