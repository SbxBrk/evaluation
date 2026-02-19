
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v8 = a6?.reduceRight;
FuzzerInjectionPoint(5);
    try { new v8(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v10 = a7?.constructor;
FuzzerInjectionPoint(7);
    try { new v10(-864587370); } catch (e) {}
FuzzerInjectionPoint(8);
    try { ("1073741825").codePointAt(); } catch (e) {}
FuzzerInjectionPoint(9);
    new SharedArrayBuffer();
FuzzerInjectionPoint(10);
    function f17(a18) {
FuzzerInjectionPoint(11);
        class C19 {

            static h = 7;

        }
FuzzerInjectionPoint(14);
        return v2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v20 = f17(f17);
FuzzerInjectionPoint(17);
    try { v20.entries(); } catch (e) {}
FuzzerInjectionPoint(18);
    f17(v20);
FuzzerInjectionPoint(19);
    f17();
FuzzerInjectionPoint(20);
    v3[9];
FuzzerInjectionPoint(21);
    return a5;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v25 = f4(f4, v3, f4);
FuzzerInjectionPoint(24);
f4(v25, v25, f4);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(26);
f4(v2, v3, BigInt64Array);