
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    Object.defineProperty([-128,2038265685,9,-3], 4294967295, { enumerable: true, set: eval });
FuzzerInjectionPoint(5);
    Math.cbrt(f3) ** f4;
FuzzerInjectionPoint(6);
    return 11n;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    const v15 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(10);
    const v16 = [-5.0,-4.0];
FuzzerInjectionPoint(11);
    const v17 = new f3(v15, v16);
FuzzerInjectionPoint(12);
    const t11 = v17.constructor;
FuzzerInjectionPoint(13);
    t11(f3, v16);
FuzzerInjectionPoint(14);
    const v23 = {

        e: 3.0,

        get e() {
FuzzerInjectionPoint(17);
            return this;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return f3;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f13();
FuzzerInjectionPoint(23);
f13();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(25);
f13();