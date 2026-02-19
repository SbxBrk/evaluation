
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    const v3 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(5);
    const v6 = {

        valueOf(a5) {
FuzzerInjectionPoint(7);
            return v0;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    const v7 = v6.valueOf(v6, v6, f1, v6, v6);
FuzzerInjectionPoint(11);
    v7[1];
FuzzerInjectionPoint(12);
    for (let i11 = 0, i12 = 10; i12; i11++, i12--) {
FuzzerInjectionPoint(13);
        Math.cbrt(i11);
FuzzerInjectionPoint(14);
        Math.acosh(v3);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v7[6];
FuzzerInjectionPoint(17);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(18);
        v2[v23];
FuzzerInjectionPoint(19);
        class C26 extends WeakMap {

        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v3;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1.call();
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();