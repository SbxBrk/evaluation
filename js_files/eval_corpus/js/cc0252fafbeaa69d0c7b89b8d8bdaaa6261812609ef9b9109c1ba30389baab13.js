
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.slice(); } catch (e) {}
FuzzerInjectionPoint(4);
const v4 = new Uint32Array(v1, v2, v2);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(8);
            const v11 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(9);
            function f12() {
FuzzerInjectionPoint(10);
                v11[1];
FuzzerInjectionPoint(11);
                const v14 = {};
FuzzerInjectionPoint(12);
                [2.220446049250313e-16,-1.2065094805191348e+307,-236938.86611155234,0.03820681904565104];
FuzzerInjectionPoint(13);
                [1.1093841876983168e+308,1.2921548702154233,1.0,58083.1138258758,-Infinity,0.0041957515816584134,-1000000000.0];
FuzzerInjectionPoint(14);
                [3.5011153028522823,1000000.0,1.5054498236401914e+308,4.155113650612222,2.2250738585072014e-308];
FuzzerInjectionPoint(15);
                v4.buffer = v2;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f12();
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return a7;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f9();
FuzzerInjectionPoint(22);
    f9();
FuzzerInjectionPoint(23);
    return f5;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v21 = f5(v1, v2, f5);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f5(v21, Float32Array, v21));
FuzzerInjectionPoint(27);
f5(f5, f5, v2);
FuzzerInjectionPoint(28);