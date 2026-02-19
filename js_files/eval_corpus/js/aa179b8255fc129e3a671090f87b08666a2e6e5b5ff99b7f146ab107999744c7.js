
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

    let v4 = 0;

    v4++;

    const v7 = constructor(F0);

    const v8 = v7.Realm;

    v8.createAllowCrossRealmAccess(v7, v8);

    v8.dispose(v4);

}

new F0(F0, F0);

const v26 = {

    toString(a13, a14, a15, a16) {

        function f17(a18, a19, a20, a21) {

            return ({ ...this }).testRunner.quit();

        }

        f17();

        return f17;

    },

};

v26.toString();