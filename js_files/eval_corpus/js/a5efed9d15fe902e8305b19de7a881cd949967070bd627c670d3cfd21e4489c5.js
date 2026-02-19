
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.0,0.06486430644501728];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return {};
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v3 = f1();
FuzzerInjectionPoint(6);
const v4 = [-865879.4747004735];
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    const v8 = v7.at();
FuzzerInjectionPoint(10);
    v8 != v8;
FuzzerInjectionPoint(11);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(12);
        const v11 = v0[v10];
FuzzerInjectionPoint(13);
        v3--;
FuzzerInjectionPoint(14);
        const v13 = [v11];
FuzzerInjectionPoint(15);
        v13.slice(v13, v7);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f16(a17) {
FuzzerInjectionPoint(18);
        const v21 = {

            a: -4294967295,

            a: -163530867,

            ...v4,

            get f() {
FuzzerInjectionPoint(23);
            },

            set b(a20) {
FuzzerInjectionPoint(25);
                super[a20] = this;
FuzzerInjectionPoint(26);
            },

        };
FuzzerInjectionPoint(28);
        v21[0] = v21;
FuzzerInjectionPoint(29);
        v21[0] = v21;
FuzzerInjectionPoint(30);
        return v3;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f16(f16);
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f5();
FuzzerInjectionPoint(35);
f5();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(37);
f5();