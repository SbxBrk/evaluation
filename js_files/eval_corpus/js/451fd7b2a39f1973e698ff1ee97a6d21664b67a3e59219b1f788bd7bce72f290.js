
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-359102.90485168854,1.72273055253569e+308,-469.8918468464086,2.0,-3.0,0.806688145848794];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new Uint16Array(v0, a2, a2);
FuzzerInjectionPoint(4);
    const v8 = v6["indexOf"]();
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(7);
            const v14 = v13--;
FuzzerInjectionPoint(8);
            const v15 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(9);
            const v16 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(10);
            const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
            for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(12);
                v17[v14];
FuzzerInjectionPoint(13);
                delete v15[v16];
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            v13++;
FuzzerInjectionPoint(16);
            function f22(a23, a24, a25) {
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            const v27 = {

                [a10]() {
FuzzerInjectionPoint(20);
                    this[1346] = v13;
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
            %OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(24);
            v8[2] = v0;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        return a12;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f9(a2, f9, v8);
FuzzerInjectionPoint(29);
    f9();
FuzzerInjectionPoint(30);
    return f1;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v30 = f1();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f1(v0, v30, v30));
FuzzerInjectionPoint(34);
f1(v0, v30, v30);