
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    `source${138}isExtensible`;
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        return f3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(7);
    const v9 = {

        valueOf() {
FuzzerInjectionPoint(9);
            const t0 = "dNd";
FuzzerInjectionPoint(10);
            t0[2699094064] -= v6;
FuzzerInjectionPoint(11);
            return v6;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();