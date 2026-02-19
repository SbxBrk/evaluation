
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0(f0, f0, f0, f0);
FuzzerInjectionPoint(5);
let v6 = Infinity;
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v14 = {

        p(a9, a10) {
FuzzerInjectionPoint(9);
            function F11() {
FuzzerInjectionPoint(10);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            Object.defineProperty(F11, "g", { enumerable: true, value: v5 });
FuzzerInjectionPoint(13);
            let v13 = new WebAssembly.Global({ value: "i32", mutable: true }, 0);
FuzzerInjectionPoint(14);
            ({"g":v6,...v13} = F11);
FuzzerInjectionPoint(15);
            return a10;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v14["p"]();
FuzzerInjectionPoint(19);
    return f7;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f7();
FuzzerInjectionPoint(22);
f7();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(24);
v17();