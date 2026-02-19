
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        o(a5) {
FuzzerInjectionPoint(4);
            return a5;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(10);
        let [,v14,v15,v16] = [536870912,4];
FuzzerInjectionPoint(11);
        f0();
FuzzerInjectionPoint(12);
        f0();
FuzzerInjectionPoint(13);
        f0();
FuzzerInjectionPoint(14);
        %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
        v12 || v12;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f11();
FuzzerInjectionPoint(19);
f11();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(21);
f11();