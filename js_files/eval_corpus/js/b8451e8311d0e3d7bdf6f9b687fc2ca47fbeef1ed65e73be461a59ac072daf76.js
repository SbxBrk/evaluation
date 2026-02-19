
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
WeakSet.toString = f0;
FuzzerInjectionPoint(8);
class C3 extends WeakSet {

}
FuzzerInjectionPoint(10);
([-268435456,WeakSet,WeakSet,[2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]]).toLocaleString();