
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        const v6 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
            a9.g = Uint8Array;
FuzzerInjectionPoint(6);
            a9.g = a9;
FuzzerInjectionPoint(7);
            return "m";
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f8(v6);
FuzzerInjectionPoint(10);
        f8(f8);
FuzzerInjectionPoint(11);
        const v15 = [v5];
FuzzerInjectionPoint(12);
        Reflect.apply(("m").charCodeAt, "0A", v15);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
        f0(f0, this);
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C18(f0, C18);
FuzzerInjectionPoint(23);
new C18();