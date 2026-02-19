
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
const v10 = [257n,96,BigInt64Array];
FuzzerInjectionPoint(3);
[];
FuzzerInjectionPoint(4);
[];
FuzzerInjectionPoint(5);
class C13 {

}
FuzzerInjectionPoint(7);
const v14 = delete C13.c;
FuzzerInjectionPoint(8);
function f15(a16, a17) {
FuzzerInjectionPoint(9);
    function f18() {
FuzzerInjectionPoint(10);
        const v23 = {

            p(a20, a21) {
FuzzerInjectionPoint(12);
                v10.d = this;
FuzzerInjectionPoint(13);
                let v22 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        try { v23.p(); } catch (e) {}
FuzzerInjectionPoint(17);
        const v27 = Array(1000);
FuzzerInjectionPoint(18);
        v27.b = v27;
FuzzerInjectionPoint(19);
        function f28() {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        v23["p"]();
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v31 = f18();
FuzzerInjectionPoint(24);
    f18();
FuzzerInjectionPoint(25);
    function f33(a34, a35) {
FuzzerInjectionPoint(26);
        v31();
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v38 = {

    [v14]() {
FuzzerInjectionPoint(31);
    },

};
FuzzerInjectionPoint(33);
f15();
FuzzerInjectionPoint(34);
f15();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(36);
f15();