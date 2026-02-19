
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ["g","VCid"];
FuzzerInjectionPoint(2);
const v4 = ["Z8","Z8",v3];
FuzzerInjectionPoint(3);
const v5 = [-247.08764634216402,-1000000000000.0,1.0,7.867361860908112,-1000.0,-1000000.0,-3.533297823626391,-0.0,-952397.0472127106,929700.7834891703];
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f6.constructor;
FuzzerInjectionPoint(8);
try { v9(v4, v5, v3); } catch (e) {}
FuzzerInjectionPoint(9);