
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-256,9007199254740991,-44838,-4294967296,1073741825,7424];
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    const v6 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(4);
    const v7 = v6[0];
FuzzerInjectionPoint(5);
    v6.pop();
FuzzerInjectionPoint(6);
    const v11 = new Proxy(v6, {}, v7);
FuzzerInjectionPoint(7);
    function f12(a13) {
FuzzerInjectionPoint(8);
        v7[a13] = a5;
FuzzerInjectionPoint(9);
        return v11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const t10 = "n";
FuzzerInjectionPoint(12);
    t10.constructor = f12;
FuzzerInjectionPoint(13);
    function f14() {
FuzzerInjectionPoint(14);
        const v16 = {

            get g() {
FuzzerInjectionPoint(16);
                return f14;
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v17 = v0.slice(4294967296);
FuzzerInjectionPoint(21);
    v17[0] = v17;
FuzzerInjectionPoint(22);
    v17.push(-53804n);
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f4();
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(27);
f4();