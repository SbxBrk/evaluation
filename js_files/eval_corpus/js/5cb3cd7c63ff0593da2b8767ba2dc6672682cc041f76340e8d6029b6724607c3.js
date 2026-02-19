
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const t2 = ("512").__proto__;
FuzzerInjectionPoint(4);
t2[1073741824] = C1;