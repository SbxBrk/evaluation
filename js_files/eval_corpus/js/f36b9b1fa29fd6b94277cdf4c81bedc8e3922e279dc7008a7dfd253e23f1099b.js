
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.955211810860199,0.8838830784883384,-653.3684455270787,854810.7494617067];
FuzzerInjectionPoint(2);
const v14 = {

    [""]: Array,

    get f() {
FuzzerInjectionPoint(5);
        function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
            'use strict';
FuzzerInjectionPoint(7);
            try { a7.compile(); } catch (e) {}
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5(v0, this, 8n);
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v15 = { ...v14 };