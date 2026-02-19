
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v7 = constructor().Realm;

        v7.createAllowCrossRealmAccess(constructor, v7, constructor);

    }

    return a1;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage("function", v12, "function");