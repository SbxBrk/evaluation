
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 630298462;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    try { a4(); } catch (e) {}
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
            const v9 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(8);
            try { v9.every(v1); } catch (e) {}
FuzzerInjectionPoint(9);
            const v11 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(10);
            function f12() {
FuzzerInjectionPoint(11);
                const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
                delete v9[v11];
FuzzerInjectionPoint(13);
                return v13;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            f12();
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return f2;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f16() {
FuzzerInjectionPoint(20);
        f7();
FuzzerInjectionPoint(21);
        return f7();
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f16();
FuzzerInjectionPoint(24);
    return f16;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2(v1, f2, f2());
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(28);
f2(v0, f2, v0);
FuzzerInjectionPoint(29);