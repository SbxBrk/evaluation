
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = {};
FuzzerInjectionPoint(3);
    const v8 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(4);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        const v14 = a11.toString();
FuzzerInjectionPoint(7);
        v14.split(a11, 268435456, a2, v14);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v16 = new F9(v8);
FuzzerInjectionPoint(10);
    const t9 = v16.constructor;
FuzzerInjectionPoint(11);
    new t9(F9);
FuzzerInjectionPoint(12);
    new Uint16Array(15, 268435456, -2);
FuzzerInjectionPoint(13);
    a2 <= a2;
FuzzerInjectionPoint(14);
    a3 - a3;
FuzzerInjectionPoint(15);
    const v26 = [27100,3260,5];
FuzzerInjectionPoint(16);
    function f27() {
FuzzerInjectionPoint(17);
        v26 == f27;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v29 = -4294967297 & a2;
FuzzerInjectionPoint(20);
    const t19 = 13;
FuzzerInjectionPoint(21);
    t19.b = (4.0 / v29) << a2;
FuzzerInjectionPoint(22);
    return v29;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);