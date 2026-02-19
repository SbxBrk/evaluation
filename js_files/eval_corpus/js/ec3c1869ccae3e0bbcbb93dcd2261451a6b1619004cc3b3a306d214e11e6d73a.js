
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        for (let i8 = 0, i9 = 10;

            i9;

            (() => {
FuzzerInjectionPoint(6);
                let v12 = 2927;
FuzzerInjectionPoint(7);
                let v13 = [256,2,1000,16,-9007199254740991,1941715078];
FuzzerInjectionPoint(8);
                let v14 = [-8,-33239,-1024,18394,1019762593,-578303398,4294967297,536870889,50742,-256];
FuzzerInjectionPoint(9);
                [v14,v13,v12] = v14;
FuzzerInjectionPoint(10);
                function f15(a16, a17, a18) {
FuzzerInjectionPoint(11);
                    const v20 = new Uint8ClampedArray();
FuzzerInjectionPoint(12);
                    v20[461] = a18;
FuzzerInjectionPoint(13);
                    return f15;
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                function f22(a23) {
FuzzerInjectionPoint(16);
                    [65536] < "function";
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                f22();
FuzzerInjectionPoint(19);
                f15(f15, f15, f15);
FuzzerInjectionPoint(20);
            })()) {
FuzzerInjectionPoint(21);
            i9--;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        return f0;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f4(a3);
FuzzerInjectionPoint(26);
    f4();
FuzzerInjectionPoint(27);
    return f0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v33 = f0(f0, f0, f0);
FuzzerInjectionPoint(30);
const v34 = f0(v33, v33, f0);
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(32);
f0(v34, v34, f0);