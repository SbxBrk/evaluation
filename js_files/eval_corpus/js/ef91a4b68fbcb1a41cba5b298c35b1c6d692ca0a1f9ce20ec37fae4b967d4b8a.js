
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    p(a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(4);
        return 255;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
function f7(a8, a9) {
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v6[Symbol.iterator] = f7;
FuzzerInjectionPoint(11);
const v13 = new Uint32Array(255);
FuzzerInjectionPoint(12);
v13[247];
FuzzerInjectionPoint(13);
const v17 = new Float64Array(659);
FuzzerInjectionPoint(14);
v17.toString = Symbol;
FuzzerInjectionPoint(15);
try { v17.toString(); } catch (e) {}
FuzzerInjectionPoint(16);
5 != 5;
FuzzerInjectionPoint(17);
try { Float32Array(v6, v6, "max"); } catch (e) {}
FuzzerInjectionPoint(18);
new Float32Array(5);
FuzzerInjectionPoint(19);
const v24 = [-Infinity];
FuzzerInjectionPoint(20);
[1000000000000.0,1e-15,0.5357280469742216,-1.3840936418159483e+308,-1.0,1000000.0,0.6061434827716745,0.0,-677514.6215560352];
FuzzerInjectionPoint(21);
const v26 = [1000.0,4.0,1e-15,2.220446049250313e-16,0.0];
FuzzerInjectionPoint(22);
try { v26(); } catch (e) {}
FuzzerInjectionPoint(23);
switch (v26) {

    case v26:
FuzzerInjectionPoint(25);
        break;
FuzzerInjectionPoint(26);
    default:
FuzzerInjectionPoint(27);
        break;
FuzzerInjectionPoint(28);
    case v24:
FuzzerInjectionPoint(29);
        break;
FuzzerInjectionPoint(30);
}