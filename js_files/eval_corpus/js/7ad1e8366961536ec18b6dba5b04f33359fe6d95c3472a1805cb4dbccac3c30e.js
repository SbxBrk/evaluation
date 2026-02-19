
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 ?? a1;
FuzzerInjectionPoint(3);
    const v5 = Array(122);
FuzzerInjectionPoint(4);
    try { v5.fill(f0); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = new Set();
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        const v14 = {

            p(a11, a12) {
FuzzerInjectionPoint(9);
                let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(10);
                return v2;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        let v16;
FuzzerInjectionPoint(14);
        try { v16 = ("p").valueOf(v14, 122); } catch (e) {}
FuzzerInjectionPoint(15);
        return v16;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v17 = f9();
FuzzerInjectionPoint(18);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
    function f19(a20, a21) {
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(21);
        return a1;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v22 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(24);
    const v23 = { __proto__: v5, ...v22 };
FuzzerInjectionPoint(25);
    const v24 = v23.toLocaleString(f19, v23, f0, f0, f0);
FuzzerInjectionPoint(26);
    v24.match(v24);
FuzzerInjectionPoint(27);
    return v8;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
try { f0(f0); } catch (e) {}