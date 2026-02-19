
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
                function f14(a15) {
FuzzerInjectionPoint(9);
                    a15 !== v12;
FuzzerInjectionPoint(10);
                    return f14;
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                f14();
FuzzerInjectionPoint(13);
                let v18 = [-8,-33239,-1024,18394,1019762593,-578303398,4294967297,536870889,50742,-256];
FuzzerInjectionPoint(14);
                [v18,v13,v12] = v18;
FuzzerInjectionPoint(15);
                function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
                    const v24 = new Uint8ClampedArray();
FuzzerInjectionPoint(17);
                    const v29 = [15545,null];
FuzzerInjectionPoint(18);
                    Reflect.apply(String.fromCodePoint, String, v29);
FuzzerInjectionPoint(19);
                    v24[461] = a22;
FuzzerInjectionPoint(20);
                    return f19;
FuzzerInjectionPoint(21);
                }
FuzzerInjectionPoint(22);
                function f33(a34) {
FuzzerInjectionPoint(23);
                    return [65536] < "function";
FuzzerInjectionPoint(24);
                }
FuzzerInjectionPoint(25);
                f33();
FuzzerInjectionPoint(26);
                f19(f19, f19, f19);
FuzzerInjectionPoint(27);
            })()) {
FuzzerInjectionPoint(28);
            i9--;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        return a5;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f4();
FuzzerInjectionPoint(33);
    f4();
FuzzerInjectionPoint(34);
    function f45() {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    `4294967295${647512162n}1073741824${f45}bdP`;
FuzzerInjectionPoint(37);
    return f0;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v47 = f0(f0, f0, f0);
FuzzerInjectionPoint(40);
const v48 = f0();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(42);
f0(v47, v48, v48);