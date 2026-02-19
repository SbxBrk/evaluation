
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
4n % 4n;
FuzzerInjectionPoint(2);
const v4 = new Set();
FuzzerInjectionPoint(3);
const v5 = v4?.constructor;
FuzzerInjectionPoint(4);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(5);
const v7 = [41725,-1349304602,536870912,-2147483648,128,4294967295,-9007199254740990,268435439,-18141];
FuzzerInjectionPoint(6);
[3131,1767476895,-18721,1552587775,14,57300,1073741825];
FuzzerInjectionPoint(7);
[16,2544];
FuzzerInjectionPoint(8);
8 >>> 8;
FuzzerInjectionPoint(9);
-2147483649 >>> -2147483649;
FuzzerInjectionPoint(10);
function f15() {
FuzzerInjectionPoint(11);
    const v16 = [536870912,4];
FuzzerInjectionPoint(12);
    const v17 = v16.copyWithin;
FuzzerInjectionPoint(13);
    try { new v17(v16, v16); } catch (e) {}
FuzzerInjectionPoint(14);
    const v20 = Math?.sqrt;
FuzzerInjectionPoint(15);
    try { new v20(false); } catch (e) {}
FuzzerInjectionPoint(16);
    let v22;
FuzzerInjectionPoint(17);
    try { v22 = Math.tan(v7); } catch (e) {}
FuzzerInjectionPoint(18);
    v22 % v22;
FuzzerInjectionPoint(19);
    return Math.log2(v16 >> 45324);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v27 = f15();
FuzzerInjectionPoint(22);
v27 >>> v27;
FuzzerInjectionPoint(23);
f15();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(25);
f15();
FuzzerInjectionPoint(26);