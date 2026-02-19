
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ([-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0])["unshift"](Float64Array);
FuzzerInjectionPoint(3);
    function f10(a11, a12) {
FuzzerInjectionPoint(4);
        let v13 = arguments;
FuzzerInjectionPoint(5);
        ({"b":v13,"callee":v13,"length":v13,...v13} = v13);
FuzzerInjectionPoint(6);
        return "unshift";
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f10(9007199254740990, -1, -1, f10);
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f1(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(12);
const v16 = f1(v15, f1, v15);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(Float64Array, f1, v16);
FuzzerInjectionPoint(15);