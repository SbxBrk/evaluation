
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
function f4() {
FuzzerInjectionPoint(7);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    v6.at();
FuzzerInjectionPoint(9);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(10);
        const v9 = v6[v8];
FuzzerInjectionPoint(11);
        v2--;
FuzzerInjectionPoint(12);
        [v9];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f13(a14) {
FuzzerInjectionPoint(15);
        const v18 = {

            a: -128,

            a: -163530867,

            ...v3,

            get f() {
FuzzerInjectionPoint(20);
            },

            set asyncDispose(a17) {
FuzzerInjectionPoint(22);
                super[a17] = this;
FuzzerInjectionPoint(23);
            },

        };
FuzzerInjectionPoint(25);
        v18[0] = v18;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    const v19 = f13();
FuzzerInjectionPoint(28);
    try { new Symbol(v19); } catch (e) {}
FuzzerInjectionPoint(29);
    const v24 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(30);
    v24[0] = v24;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f4();
FuzzerInjectionPoint(33);
f4();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(35);
f4();