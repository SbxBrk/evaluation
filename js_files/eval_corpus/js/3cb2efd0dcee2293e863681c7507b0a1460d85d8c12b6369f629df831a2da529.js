
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            const v7 = [1371822476,9007199254740991,65537,-15,268435456,-1050694879,-4294967295];
FuzzerInjectionPoint(5);
            function f8() {
FuzzerInjectionPoint(6);
                let v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
                v9[5] = undefined;
FuzzerInjectionPoint(8);
                for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
                    v9[v10];
FuzzerInjectionPoint(10);
                    v9 = v7;
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                return v9;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v12 = f8();
FuzzerInjectionPoint(15);
            v12.e = v12;
FuzzerInjectionPoint(16);
            f8();
FuzzerInjectionPoint(17);
            %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return f0;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f4();
FuzzerInjectionPoint(22);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v15 = f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0(f0, v15, f0);
FuzzerInjectionPoint(28);