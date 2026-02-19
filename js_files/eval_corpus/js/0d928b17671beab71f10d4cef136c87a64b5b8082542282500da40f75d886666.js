
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4.0,1.5984538964844887e+308,-1.767099285385373e+308,-3.0,0.0,1.1986120640383276e+308,-1e-15,634.5378374278296,-1.161493477993325,1000000000.0];
FuzzerInjectionPoint(2);
const v3 = {

    next() {
FuzzerInjectionPoint(4);
        return 1;
FuzzerInjectionPoint(5);
    },

    type: v0,

};
FuzzerInjectionPoint(8);
v3.toJSON = 1;
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify(v3));