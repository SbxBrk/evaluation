
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    let v4 = 0;

    v4++;

    const v8 = constructor().Realm;

    v8.createAllowCrossRealmAccess();

    return v8.dispose(v4);

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(f0, v13, Worker, "function", v13);