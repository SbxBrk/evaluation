
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc({});
FuzzerInjectionPoint(2);
let v6 = undefined;
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
        v6--;
FuzzerInjectionPoint(6);
        let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
        return v10;
FuzzerInjectionPoint(8);
        function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
            return f11;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f17() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const t13 = 1;
FuzzerInjectionPoint(15);
    t13.valueOf = f17;
FuzzerInjectionPoint(16);
    const t15 = 1;
FuzzerInjectionPoint(17);
    t15[0] = 1;
FuzzerInjectionPoint(18);
    return -869939044;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7();
FuzzerInjectionPoint(21);
f7();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(23);
f7();
FuzzerInjectionPoint(24);