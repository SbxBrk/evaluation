
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,268435441,4294967295,-65535,268435441,-65535,10];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = /\11/msgiy;
FuzzerInjectionPoint(4);
    with (v2) {
FuzzerInjectionPoint(5);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
            let v6 = [v0];
FuzzerInjectionPoint(7);
            function F7() {
FuzzerInjectionPoint(8);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
                --v6;
FuzzerInjectionPoint(10);
                Int8Array instanceof Int16Array;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v11 = new F7();
FuzzerInjectionPoint(13);
            const v13 = {

                get g() {
FuzzerInjectionPoint(15);
                    return v11;
FuzzerInjectionPoint(16);
                },

            };
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();