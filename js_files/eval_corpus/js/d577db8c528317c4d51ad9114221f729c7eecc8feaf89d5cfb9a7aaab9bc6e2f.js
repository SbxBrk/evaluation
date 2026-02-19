
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.3328991124504875e+305,1.1438510951056284e+308,1.7976931348623157e+308,-1000000.0,-1.834347376665825,629.2680033058446,-2.2250738585072014e-308,4.761415468154258,-994198.1406828042];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(6);
    v3.concat(...v0, ...v0, ...v3, v0.flat(v0));
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C1.valueOf = f2;
FuzzerInjectionPoint(10);
C1.valueOf();