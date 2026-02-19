
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new Date();
FuzzerInjectionPoint(2);
const v8 = v7?.setFullYear;
FuzzerInjectionPoint(3);
try { new v8("X", 1, "undefined"); } catch (e) {}
FuzzerInjectionPoint(4);
[-1.0,1.0,Infinity,-2.2250738585072014e-308,2.2250738585072014e-308];
FuzzerInjectionPoint(5);
const v11 = [-5.0,3.0,121.78204642851051,3.0,-2.220446049250313e-16,-0.8591553095979378,-1000000000.0,-1000000000000.0];
FuzzerInjectionPoint(6);
try { v11.lastIndexOf(Date); } catch (e) {}
FuzzerInjectionPoint(7);
[2.220446049250313e-16,-0.3796779325543156,-1000000000.0,-1e-15,-8.172442543168742,-1000000.0,1.7976931348623157e+308,NaN,-1000000.0,-1.1253051025443865e+308];
FuzzerInjectionPoint(8);
class C17 {

}
FuzzerInjectionPoint(10);
const v20 = new Int8Array(4096);
FuzzerInjectionPoint(11);
v20?.findLastIndex;
FuzzerInjectionPoint(12);
class C22 {

}
FuzzerInjectionPoint(14);
for (const v23 in v20) {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
for (const v24 in C22) {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(19);
    class C29 {

    }
FuzzerInjectionPoint(21);
}