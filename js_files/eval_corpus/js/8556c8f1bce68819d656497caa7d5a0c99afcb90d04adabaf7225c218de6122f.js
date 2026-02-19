
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new WeakSet();
FuzzerInjectionPoint(2);
const v5 = v4?.has;
FuzzerInjectionPoint(3);
try { new v5(v4); } catch (e) {}
FuzzerInjectionPoint(4);
const v7 = [127n,v4,-9223372036854775808n,WeakSet];
FuzzerInjectionPoint(5);
[v7,[495574273n,127n,v4,v7],v4,v7];
FuzzerInjectionPoint(6);
let v15 = -1073741824n;
FuzzerInjectionPoint(7);
for (const v17 of "execution") {
FuzzerInjectionPoint(8);
    gc("async");
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v15--;
FuzzerInjectionPoint(11);
/(\1\2(a(?:\1(b\1\2))\2)\1+)/uds;
FuzzerInjectionPoint(12);
const v26 = [536870912,4] >> 45324;
FuzzerInjectionPoint(13);
function f27() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Math.log2(v26);
FuzzerInjectionPoint(16);