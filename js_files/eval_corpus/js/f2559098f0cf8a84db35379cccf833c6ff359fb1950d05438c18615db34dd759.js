
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v23 = -324372176n === -324372176n;
FuzzerInjectionPoint(2);
function f26() {
FuzzerInjectionPoint(3);
    class C29 {

    }
FuzzerInjectionPoint(5);
    C29.prototype = C29;
FuzzerInjectionPoint(6);
    for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(7);
        const v32 = "p" + v30;
FuzzerInjectionPoint(8);
        v32 == v32;
FuzzerInjectionPoint(9);
        C29[v32] = v30;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v35 = { b: v23 };
FuzzerInjectionPoint(12);
    return -1000.0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v38 = {

    get f() {
FuzzerInjectionPoint(16);
        return this;
FuzzerInjectionPoint(17);
    },

    get f() {
FuzzerInjectionPoint(19);
        return this;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
f26();
FuzzerInjectionPoint(23);
f26();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(25);
f26();