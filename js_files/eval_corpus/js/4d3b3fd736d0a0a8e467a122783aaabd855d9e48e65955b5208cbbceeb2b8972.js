
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.34385512559144e+308,0.3542602326917308,-2.220446049250313e-16,-1000000000.0,-1000000.0,NaN,-1.414092136432923e+307,-8.628707824734406,Infinity];
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        const v8 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(5);
        function f9(a10) {
FuzzerInjectionPoint(6);
            return v1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        Object.defineProperty(v8, "iterator", { enumerable: true, get: a6, set: f9 });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try { new C2(v1, v1, 16); } catch (e) {}