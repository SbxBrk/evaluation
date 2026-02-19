
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-359102.90485168854,1.72273055253569e+308,-469.8918468464086,2.0,-3.0,0.806688145848794];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new Uint16Array();
FuzzerInjectionPoint(4);
    const v8 = v6["indexOf"]();
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(7);
            const v14 = ~v13;
FuzzerInjectionPoint(8);
            const v15 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(9);
            const v16 = [15716,9223372036854775807,-2,-65537,-469979593,4,54336];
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
            function f21(a22, a23, a24) {
FuzzerInjectionPoint(16);
                return v0;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            const v26 = {

                [a10]() {
FuzzerInjectionPoint(20);
                    this[1346] = v13;
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
            %OptimizeFunctionOnNextCall(f21);
FuzzerInjectionPoint(24);
            v8[2] = v0;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        return a4;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f9(Uint16Array, f9(a2, f9, v8), "indexOf");
FuzzerInjectionPoint(29);
    return f1;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v29 = f1();
FuzzerInjectionPoint(32);
const v30 = f1();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(v30);
FuzzerInjectionPoint(34);
f1(f1, v29, v30);