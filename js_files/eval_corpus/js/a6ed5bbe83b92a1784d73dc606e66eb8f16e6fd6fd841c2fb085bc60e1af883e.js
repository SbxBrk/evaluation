
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
            ([-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0])["unshift"](Float64Array);
FuzzerInjectionPoint(6);
            function f13(a14, a15) {
FuzzerInjectionPoint(7);
                let v16 = arguments;
FuzzerInjectionPoint(8);
                ({"b":v16,"callee":v16,"length":v16,...v16} = v16);
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f13(9007199254740990, -1, -1);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f4(f4, v1, v2);
FuzzerInjectionPoint(13);
        f4();
FuzzerInjectionPoint(14);
        %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
        f4(v1, f4, f0);
FuzzerInjectionPoint(16);
        delete v1[v1[v2]];
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);