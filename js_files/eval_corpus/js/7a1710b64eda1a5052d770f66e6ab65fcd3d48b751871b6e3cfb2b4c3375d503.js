
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2 & v2;
FuzzerInjectionPoint(5);
        const v4 = v1[v2];
FuzzerInjectionPoint(6);
        v4 != v4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f7(a8) {
FuzzerInjectionPoint(9);
        a8 != a8;
FuzzerInjectionPoint(10);
        const v12 = {

            set b(a11) {
FuzzerInjectionPoint(12);
                super[a11] = this;
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        return f0;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v13 = f7(-4294967295);
FuzzerInjectionPoint(18);
    v13 ?? v13;
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();