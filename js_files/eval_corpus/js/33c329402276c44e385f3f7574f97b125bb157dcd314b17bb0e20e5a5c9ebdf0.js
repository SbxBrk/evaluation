
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const t2 = C1.constructor;
FuzzerInjectionPoint(4);
new t2();
FuzzerInjectionPoint(5);
C1.__lookupGetter__;
FuzzerInjectionPoint(6);
new C1();
FuzzerInjectionPoint(7);
[-5.0,-2.220446049250313e-16,5.0,-4.937284895267817,-5.0,-1000000000000.0,1000.0,-1e-15,0.0805148364798044,1000000.0];
FuzzerInjectionPoint(8);
1571 | 1571;
FuzzerInjectionPoint(9);
const v11 = [268435440,-5488,-2147483649,536870889,-1246036791,-11,-350,20024,1000];
FuzzerInjectionPoint(10);
v11[5] = v11;
FuzzerInjectionPoint(11);
Int8Array.g = Int8Array;
FuzzerInjectionPoint(12);
const v15 = new Int8Array(1293);
FuzzerInjectionPoint(13);
let v17;
FuzzerInjectionPoint(14);
try { v17 = ("undefined").fontsize(v15); } catch (e) {}
FuzzerInjectionPoint(15);
try { v17.normalize(); } catch (e) {}