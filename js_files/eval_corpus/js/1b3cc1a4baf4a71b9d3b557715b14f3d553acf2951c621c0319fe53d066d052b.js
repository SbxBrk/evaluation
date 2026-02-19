
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = f0();
FuzzerInjectionPoint(5);
const v3 = [-865879.4747004735];
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    v7.at();
FuzzerInjectionPoint(9);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
        const v10 = v7[v9];
FuzzerInjectionPoint(11);
        v2--;
FuzzerInjectionPoint(12);
        [v10];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f13(a14) {
FuzzerInjectionPoint(15);
        const v18 = {

            a: -163530867,

            ...v3,

            get f() {
FuzzerInjectionPoint(19);
            },

            set b(a17) {
FuzzerInjectionPoint(21);
                super[a17] = this;
FuzzerInjectionPoint(22);
            },

        };
FuzzerInjectionPoint(24);
        v18[0] = v18;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f13();
FuzzerInjectionPoint(27);
    return Uint32Array;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f5();
FuzzerInjectionPoint(30);
f5();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(32);
f5();